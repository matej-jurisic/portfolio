import PostListItem from "../components/c_postListItem/PostListItem";
import { useLanguage } from "../context/ApplicationContext";
import { posts } from "../data/posts";
import styles from "./Lists.module.css";

export default function PostList() {
    const { t } = useLanguage();

    return (
        <>
            <h1>{t("postsTitle")}</h1>
            {posts.length === 0 && <p>{t("noPosts")}</p>}
            <ul className={styles.list}>
                {posts.map((p) => (
                    <li key={p.pathName}>
                        <PostListItem postInfo={p} />
                    </li>
                ))}
            </ul>
        </>
    );
}
