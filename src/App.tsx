import { ShellHeader } from './components/ShellHeader';
import { ShellFooter } from './components/ShellFooter';
import { MenuView } from './components/MenuView';

export default function App() {
  return (
    <div className="min-h-screen menu-sunburst flex flex-col">
      <ShellHeader />
      <MenuView />
      <ShellFooter />
    </div>
  );
}
