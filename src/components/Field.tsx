import { useItemProvider } from "../hooks/useItemProvider";

type ItemProviderReturn = { item: Record<string, unknown> | undefined }; // Adjust this type as needed

export default function Field({ name }: { name: string }) {
  const { item } = useItemProvider() as ItemProviderReturn;
  if (item) {
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <td className="field-name">{(item as any)[name]}</td>
    );
  }
  return <td className="field-name">{name}</td>;
}
