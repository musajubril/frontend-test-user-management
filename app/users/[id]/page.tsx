import { getUser } from "@/services/apiUrl.service";
import { TopHeader } from "@/components/users/profile/top-header";
import { ProfileBreadcrumbs } from "@/components/users/profile/profile-breadcrumbs";
import { ProfileHeader } from "@/components/users/profile/profile-header";
import { ContactDetails } from "@/components/users/profile/contact-details";
import { CompanyCard } from "@/components/users/profile/company-card";
import { AddressCard } from "@/components/users/profile/address-card";
import { Metadata } from "next";

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const user = await getUser(id);
    return {
      title: user.name,
      description: `View profile details for ${user.name} (@${user.username})`,
    };
  } catch (error) {
    return {
      title: "User Profile",
    };
  }
}

export default async function UserProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const user = await getUser(id);

  return (
    <div className="min-h-screen bg-[#101622] text-white font-sans flex flex-col">
      <TopHeader />

      <main className="flex-1 flex flex-col items-center py-8 px-4 md:px-10 lg:px-40 w-full">
        <div className="flex flex-col max-w-[1200px] w-full gap-6">
          <ProfileBreadcrumbs />
          <ProfileHeader user={user} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="flex flex-col gap-6">
              <ContactDetails user={user} />
              <CompanyCard user={user} />
            </div>
            <div className="lg:col-span-2 flex flex-col h-full">
              <AddressCard user={user} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
