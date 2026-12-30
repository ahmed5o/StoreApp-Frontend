import { HomeHero } from '../components/HomeHero';
import { HomeNavigation } from '../components/HomeNavigation';
import { HomeBenefits } from '../components/HomeBenefits';
import { HomeCTA } from '../components/HomeCTA';

export function HomePage() {
    return (
        <main className="space-y-20 pb-12">
            <HomeHero />
            <HomeNavigation />
            <HomeBenefits />
            <HomeCTA />
        </main>
    );
}

export default HomePage;
