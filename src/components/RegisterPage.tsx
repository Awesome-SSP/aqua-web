import { RegisterForm } from "./RegisterForm";
import { RegisterIllustrationPanel } from "./RegisterIllustrationPanel";
import { PageType } from "../App";

interface RegisterPageProps {
  onNavigate: (page: PageType) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Column - Illustration (50% width) */}
      <RegisterIllustrationPanel />
      
      {/* Right Column - Register Form (40-45% width) */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-8">
        <RegisterForm onNavigate={onNavigate} />
      </div>
    </div>
  );
}