import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Approved from "./approved";
import Pending from "./pending";
import Rejected from "./rejected";

export default function page() {
  return (
    <Tabs defaultValue="pending" className="w-full ">
      <TabsList className=" w-[50%]">
        <TabsTrigger value="pending">Pending</TabsTrigger>
        <TabsTrigger value="approved">Approved</TabsTrigger>
        <TabsTrigger value="rejected">Rejected</TabsTrigger>
      </TabsList>
      <TabsContent value="pending">
        <Pending />
      </TabsContent>
      <TabsContent value="approved">
        <Approved />
      </TabsContent>
      <TabsContent value="rejected">
        <Rejected />
      </TabsContent>
    </Tabs>
  );
}
