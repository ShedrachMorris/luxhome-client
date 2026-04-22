import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Approved from "./approved";
import Pending from "./pending";
import Rejected from "./rejected";

export default function page() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-slate-900">My Properties</h1>
        <p className="text-slate-500 font-medium">Manage and track your listed properties.</p>
      </div>

      <Tabs defaultValue="pending" className="w-full space-y-6">
        <TabsList className="bg-slate-100/50 p-1 rounded-2xl border border-slate-200 w-fit">
          <TabsTrigger 
            value="pending" 
            className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color font-semibold"
          >
            Pending
          </TabsTrigger>
          <TabsTrigger 
            value="approved" 
            className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color font-semibold"
          >
            Approved
          </TabsTrigger>
          <TabsTrigger 
            value="rejected" 
            className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary-color font-semibold"
          >
            Rejected
          </TabsTrigger>
        </TabsList>

        <div className="mt-4">
          <TabsContent value="pending" className="m-0 border-none p-0 focus-visible:ring-0">
            <Pending />
          </TabsContent>
          <TabsContent value="approved" className="m-0 border-none p-0 focus-visible:ring-0">
            <Approved />
          </TabsContent>
          <TabsContent value="rejected" className="m-0 border-none p-0 focus-visible:ring-0">
            <Rejected />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
