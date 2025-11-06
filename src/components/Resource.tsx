import { ResourceContextProvider } from "../providers/ResourceProvider";

export default function Resource({name, list, create }: {name: string, list: React.ComponentType, create?: React.ComponentType}) {
  const ListComponent = list;
  const CreateComponent = create;
  return (
    <>
      <ResourceContextProvider name={name}>
        <ListComponent />
        <hr />
        {CreateComponent && <CreateComponent />}
      </ResourceContextProvider>
    </>
  );
}
