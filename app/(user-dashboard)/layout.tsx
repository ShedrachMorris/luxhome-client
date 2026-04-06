import ProfileHeader from "@/components/profile-header";
import ProfileSidebar from "@/components/profile-sidebar";

type UserLayoutType = {
  children: React.ReactNode;
};

export default function UserLayout({ children }: UserLayoutType) {
  return (
    <section className="w-full space-y-[40px] bg-gray-200 min-h-screen pb-[50px]">
      <ProfileHeader />
      <div className="grid sm:grid-cols-[1fr_2fr] gap-[40px] max-w-[1200px] mx-auto  ">
        <div className="h-fit">
          <ProfileSidebar />
        </div>

        <div className=" p-[20px] rounded-[20px] shadow-2xl ">{children}</div>
      </div>
    </section>
  );
}
