import { Hero } from '@/components/Hero';
import { Flavors } from '@/components/Flavors';
import { Story } from '@/components/Story';
import { Locations } from '@/components/Locations';

export default function Home() {
  return (
    <main>
      <Hero />
      <Flavors />
      <Story />
      <Locations />
    </main>
  );
}