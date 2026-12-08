/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppExperience } from './components/AppExperience';
import { DeveloperSection } from './components/DeveloperSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { HeroBanner } from './components/HeroBanner';

export default function App() {
  return (
    <main className="min-h-screen bg-[#070709] text-white">
      <HeroBanner />
      <FeaturesGrid />
      <AppExperience />
      <DeveloperSection />
    </main>
  );
}
