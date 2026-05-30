import { Button } from "@/components/ui/button";
import { signInWithGoogle, logout } from "@/auth/googleAuth";
import { useAuth } from "@/context/AuthContext";

function Navbar() {
  const { user } = useAuth();

  return (
    <div className="flex justify-between items-center px-6 py-4 border-b">
      <h1 className="font-bold text-2xl">Travel AI</h1>

      {!user ? (
        <Button onClick={signInWithGoogle}>
          Sign in with Google
        </Button>
      ) : (
        <div className="flex items-center gap-3">
          <img src={user.photoURL} alt="User" className="w-8 h-8 rounded-full" />
          <span className="text-sm">Hi, {user.displayName}</span>
          <Button variant="outline" onClick={logout}>
            Logout
          </Button>
        </div>
      )}
    </div>
  );
}

export default Navbar;
