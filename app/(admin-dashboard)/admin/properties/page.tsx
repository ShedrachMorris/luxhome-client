import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ApprovedProperties from "./approved-properties";
import PendingProperties from "./pending-properties";
import RejectedProperties from "./rejected-properties";
import Draft from "./draft";

export default function page() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-gray-900">Property Management</h1>
        <p className="text-gray-500">Review, approve, and manage all property listings.</p>
      </div>

      <Tabs defaultValue="approved" className="w-full space-y-6">
        <TabsList className="bg-gray-100/50 p-1 rounded-2xl border border-gray-200">
          <TabsTrigger value="approved" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color">
            Approved
          </TabsTrigger>
          <TabsTrigger value="pending" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color">
            Pending Approval
          </TabsTrigger>
          <TabsTrigger value="rejected" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color">
            Rejected
          </TabsTrigger>
          <TabsTrigger value="draft" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color">
            Drafts
          </TabsTrigger>
        </TabsList>

        <div className="mt-4">
          <TabsContent value="approved" className="m-0 border-none p-0 focus-visible:ring-0">
            <ApprovedProperties />
          </TabsContent>

          <TabsContent value="pending" className="m-0 border-none p-0 focus-visible:ring-0">
            <PendingProperties />
          </TabsContent>

          <TabsContent value="rejected" className="m-0 border-none p-0 focus-visible:ring-0">
            <RejectedProperties />
          </TabsContent>

          <TabsContent value="draft" className="m-0 border-none p-0 focus-visible:ring-0">
            <Draft />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
