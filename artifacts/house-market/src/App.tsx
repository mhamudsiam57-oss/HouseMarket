import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

// Pages
import Home from '@/pages/Home';
import About from '@/pages/About';
import Agents from '@/pages/Agents';
import AgentSingle from '@/pages/AgentSingle';
import Properties from '@/pages/Properties';
import PropertiesByLocation from '@/pages/PropertiesByLocation';
import HousesForRent from '@/pages/HousesForRent';
import Apartments from '@/pages/Apartments';
import PropertySingle from '@/pages/PropertySingle';
import PostProperty from '@/pages/PostProperty';
import News from '@/pages/News';
import Resources from '@/pages/Resources';
import LatestNews from '@/pages/LatestNews';
import ContactV1 from '@/pages/ContactV1';
import ContactV2 from '@/pages/ContactV2';
import FAQ from '@/pages/FAQ';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/agents" component={Agents} />
      <Route path="/agents/:id" component={AgentSingle} />
      <Route path="/properties" component={Properties} />
      <Route path="/properties/rent" component={HousesForRent} />
      <Route path="/properties/apartments" component={Apartments} />
      <Route path="/properties/location/:city" component={PropertiesByLocation} />
      <Route path="/properties/:id" component={PropertySingle} />
      
      <Route path="/post-free">
        <PostProperty isPaid={false} />
      </Route>
      <Route path="/post-paid">
        <PostProperty isPaid={true} />
      </Route>
      
      <Route path="/news" component={News} />
      <Route path="/resources" component={Resources} />
      <Route path="/latest-news" component={LatestNews} />
      
      <Route path="/contact" component={ContactV1} />
      <Route path="/contact-v2" component={ContactV2} />
      <Route path="/faq" component={FAQ} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;