import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import matter from "gray-matter";

const sections = ["writing", "projects", "research"];
const postsDir = (section) => path.join(process.cwd(), "app", "(posts)", section, "posts");

const posts = sections.flatMap((section) =>
  fs
    .readdirSync(postsDir(section))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const file_path = path.join(postsDir(section), file);
      return { section, file, file_path, ...matter(fs.readFileSync(file_path, "utf-8")) };
    }),
);

test("every section has at least one post", () => {
  for (const section of sections) {
    const found = posts.filter((post) => post.section === section);
    assert.ok(found.length > 0, `app/(posts)/${section}/posts/ has no .mdx files, so /${section} would render an empty list`);
  }
});

test("every post has the frontmatter the Post type requires", () => {
  for (const { file_path, data } of posts) {
    const where = path.relative(process.cwd(), file_path);
    assert.equal(typeof data.title, "string", `${where}: frontmatter needs a string "title"; the page heading and <title> read it`);
    assert.ok(data.title.length > 0, `${where}: frontmatter "title" is empty`);
    assert.equal(typeof data.summary, "string", `${where}: frontmatter needs a string "summary"; the section list and the OG description read it`);
    assert.ok(data.time, `${where}: frontmatter needs a "time" block with created and updated`);
    for (const key of ["created", "updated"]) {
      const value = data.time[key];
      assert.ok(value, `${where}: frontmatter needs time.${key}; components/screens/posts reads it`);
      assert.ok(
        !Number.isNaN(new Date(value).getTime()),
        `${where}: time.${key} is ${JSON.stringify(value)}, which Date cannot parse; write an ISO 8601 string`,
      );
    }
  }
});

test("every post has a body", () => {
  for (const { file_path, content } of posts) {
    const where = path.relative(process.cwd(), file_path);
    assert.ok(content.trim().length > 0, `${where}: has frontmatter but no body, so the post page would render blank`);
  }
});

test("slugs are unique within a section", () => {
  for (const section of sections) {
    const slugs = posts.filter((post) => post.section === section).map((post) => path.basename(post.file, ".mdx"));
    const duplicates = slugs.filter((slug, index) => slugs.indexOf(slug) !== index);
    assert.deepEqual(duplicates, [], `/${section} has duplicate slugs ${duplicates.join(", ")}; rename one of the .mdx files`);
  }
});
