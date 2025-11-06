import Field from "../Field";
import List from "../List";

export default function AppList() {
  return (
    <>
      <List>
        <Field name="id" />
        <Field name="name" />
        <Field name="author" />
      </List>
    </>
  );
}
