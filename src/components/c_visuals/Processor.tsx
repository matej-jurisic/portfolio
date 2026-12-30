import styles from "./Processor.module.css";
import { useSteps } from "./useSteps";

type Register = "R0" | "R1" | "R2" | "R3" | "A";
type State = Record<Register, number> & { ram: number[] };

interface Instruction {
    byte: string;
    asm: string;
    /** Registers on the bus while it runs */
    uses: Register[];
    run: (s: State) => Partial<State>;
}

const REGISTERS: Register[] = ["R0", "R1", "R2", "R3", "A"];
const FIRST_ADDRESS = 4;

// The loop of code_examples/fibonacci from the logisim_cpu repository, byte for
// byte. Operands are written source first: MOV R0,A copies R0 to A.
const PROGRAM: Instruction[] = [
    { byte: "84", asm: "MOV R0,A", uses: ["R0", "A"], run: (s) => ({ A: s.R0 }) },
    { byte: "21", asm: "ADD A,R1", uses: ["R1", "A"], run: (s) => ({ A: s.A + s.R1 }) },
    { byte: "82", asm: "MOV A,R2", uses: ["A", "R2"], run: (s) => ({ R2: s.A }) },
    { byte: "85", asm: "MOV R1,A", uses: ["R1", "A"], run: (s) => ({ A: s.R1 }) },
    { byte: "80", asm: "MOV A,R0", uses: ["A", "R0"], run: (s) => ({ R0: s.A }) },
    { byte: "86", asm: "MOV R2,A", uses: ["R2", "A"], run: (s) => ({ A: s.R2 }) },
    { byte: "81", asm: "MOV A,R1", uses: ["A", "R1"], run: (s) => ({ R1: s.A }) },
    { byte: "8b", asm: "MOV A,*R3", uses: ["A", "R3"], run: (s) => ({ ram: [...s.ram, s.A] }) },
    { byte: "87", asm: "MOV R3,A", uses: ["R3", "A"], run: (s) => ({ A: s.R3 }) },
    { byte: "08", asm: "INC A", uses: ["A"], run: (s) => ({ A: s.A + 1 }) },
    { byte: "83", asm: "MOV A,R3", uses: ["A", "R3"], run: (s) => ({ R3: s.A }) },
    { byte: "d0", asm: "JMP ADR1", uses: [], run: () => ({}) },
];

const LOOPS = 18;
const VISIBLE_LINES = 7;

const trace: State[] = [];
let state: State = { R0: 0, R1: 1, R2: 0, R3: 0, A: 1, ram: [] };
for (let i = 0; i < LOOPS * PROGRAM.length; i++) {
    state = { ...state, ...PROGRAM[i % PROGRAM.length].run(state) };
    trace.push(state);
}

const hex = (n: number) => n.toString(16).padStart(2, "0");

/** The CPU's block diagram, running its Fibonacci program */
export default function Processor() {
    // Starts a few loops in, so there is already something in memory
    const { ref, step } = useSteps<HTMLDivElement>(trace.length, 750);
    const now = (step + 5 * PROGRAM.length + 1) % trace.length;

    const line = now % PROGRAM.length;
    const instruction = PROGRAM[line];
    const { ram, ...registers } = trace[now];
    const firstLine = Math.min(
        Math.max(line - 3, 0),
        PROGRAM.length - VISIBLE_LINES
    );
    const storing = instruction.asm.includes("*");

    return (
        <div ref={ref} className={styles.cpu}>
            <div className={styles.left}>
                <div className={styles.rom}>
                    <span className={styles.title}>ROM</span>
                    {PROGRAM.slice(firstLine, firstLine + VISIBLE_LINES).map(
                        ({ byte, asm }, i) => (
                            <div
                                key={firstLine + i}
                                className={styles.line}
                                data-on={firstLine + i === line || undefined}
                            >
                                <span>{byte}</span>
                                {asm}
                            </div>
                        )
                    )}
                </div>
                <div className={styles.pc}>
                    <span className={styles.title}>PC</span>
                    {hex(FIRST_ADDRESS + line)}
                </div>
            </div>

            <div className={styles.control}>
                <strong>{instruction.asm.split(" ")[0]}</strong>
                <span className={styles.title}>Control unit</span>
            </div>

            <div className={styles.right}>
                <div className={styles.ram} data-on={storing || undefined}>
                    <span className={styles.title}>RAM</span>
                    <div>
                        {ram.slice(-3).map((value) => (
                            <span key={value}>{value}</span>
                        ))}
                    </div>
                </div>
                <div className={styles.registers}>
                    {REGISTERS.map((name) => (
                        <div
                            key={name}
                            className={styles.register}
                            data-on={
                                instruction.uses.includes(name) || undefined
                            }
                        >
                            <span>{name === "A" ? "ACC" : name}</span>
                            {registers[name]}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
