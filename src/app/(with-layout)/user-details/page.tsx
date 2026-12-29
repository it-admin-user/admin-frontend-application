import { ClientUserDetails } from "@/components/page/user-details/ClientUserDetails";

export default function page() {
  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">User Details Page</h1>
      <ClientUserDetails />
    </div>
  );
}
