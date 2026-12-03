import { HomeHero } from '@/features/home/components/HomeHero';
import { HomeNavigation } from '@/features/home/components/HomeNavigation';
import { HomeBenefits } from '@/features/home/components/HomeBenefits';
import { HomeCTA } from '@/features/home/components/HomeCTA';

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
