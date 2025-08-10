import { ChangeTheme } from "../changeTheme/change-theme";

export const Header: React.FC = () => (
  <header className="border-b border-base-content/10 dark:border-base-100/10">
    <div className="container flex items-center justify-between px-5 py-4">
      <div>
        <ChangeTheme />
      </div>
      <div>TO DO</div>
    </div>
  </header>
);
