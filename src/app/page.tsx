import Home from './(landing)/page';
import LandingLayout from './(landing)/layout';

export default function RootPage() {
  return (
    <LandingLayout>
      <Home />
    </LandingLayout>
  );
}
