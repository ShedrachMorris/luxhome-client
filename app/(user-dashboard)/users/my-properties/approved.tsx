import MyPropertyTable from "@/components/user-property-table";

export default function Approved() {
  return (
    <div>
      <MyPropertyTable status="verified" title="Approved Properties" />
    </div>
  );
}
