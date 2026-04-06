import MyPropertyTable from "@/components/user-property-table";

export default function Pending() {
  return (
    <div>
      <MyPropertyTable status="pending" title="Pending Properties" />
    </div>
  );
}
