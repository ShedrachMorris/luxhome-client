import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ApprovedProperties from "./approved-properties";
import PendingProperties from "./pending-properties";
import RejectedProperties from "./rejected-properties";
import Draft from "./draft";

export default function page() {
  return (
    <div className="p-[20px]">
      <Tabs defaultValue="approved" className="w-full space-y-[20px]">
        <TabsList>
          <TabsTrigger value="approved">Approved Properties</TabsTrigger>
          <TabsTrigger value="pending">Pending Properties</TabsTrigger>
          <TabsTrigger value="rejected">Rejected Properties</TabsTrigger>
          <TabsTrigger value="draft">Draft</TabsTrigger>
        </TabsList>

        <TabsContent value="approved">
          <ApprovedProperties />
        </TabsContent>

        <TabsContent value="pending">
          <PendingProperties />
        </TabsContent>

        <TabsContent value="rejected">
          <RejectedProperties />
        </TabsContent>

        <TabsContent value="draft">
          <Draft />
        </TabsContent>
      </Tabs>
    </div>
  );
}
