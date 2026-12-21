// preview page for newly created UI components

// components
import AuthForm from "@/components/AuthForm"
import Avatar from "@/components/Avatar"
import Skeleton from "@/components/Skeleton"

export default function PreviewPage() {
  return (
    <div className="page-content">
      <h2>Preview</h2>
      <h3 className="mt-6 font-semibold">AuthForm</h3>
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AuthForm mode="login" />
        <AuthForm mode="signup" />
      </div>

      <h3 className="mt-6 font-semibold">Avatar</h3>
      <div className="mt-4 flex gap-4">
        <Avatar name="alice" />
        <Avatar name="PocketHeist" />
        <Avatar name="John Doe" />
      </div>

      <h3 className="mt-6 font-semibold">Skeleton</h3>
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    </div>
  )
}
