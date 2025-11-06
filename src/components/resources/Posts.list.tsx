import Field from "../Field";
import List from "../List";

export default function PostList() {
  return (
    <>
      <List>
        <Field name="title" />
        <Field name="content" />
        <Field name="author" />
      </List>
    </>
  );
}
