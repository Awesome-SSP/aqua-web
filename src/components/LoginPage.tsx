import { LoginForm } from "./LoginForm";
import { LoginIllustrationPanel } from "./LoginIllustrationPanel";
import { PageType } from "../App";

interface LoginPageProps {
  onNavigate: (page: PageType) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Column - Illustration (50% width) */}
      <LoginIllustrationPanel />
      
      {/* Right Column - Login Form (40-45% width) */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-8">
        <LoginForm onNavigate={onNavigate} />
      </div>
    </div>
  );
}