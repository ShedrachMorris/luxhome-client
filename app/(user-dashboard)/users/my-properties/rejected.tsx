import MyPropertyTable from "@/components/user-property-table";

export default function Rejected() {
  return (
    <div>
      <MyPropertyTable status="rejected" title="Rejected Properties" />
    </div>
  );
}
