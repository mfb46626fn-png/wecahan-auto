import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CenterSiteShell } from "../../components/center/layout/CenterSiteShell";
import { GlobalSiteShell } from "../../components/global/layout/GlobalSiteShell";
import { getHostname } from "../../lib/site/get-hostname";
import { detectSiteFamily } from "../../lib/site/detect-site-family";
import { getCenterPageContent } from "../../config/sites/center";
import { ContactContent as CenterContactContent } from "../../content/center/contact";
import { globalContactContent } from "../../content/global/contact";

// Center Contact Blocks
import {
    CenterContactHeroBlock,
    CenterContactWhatToShareBlock,
    CenterContactNextStepsBlock,
    CenterContactExpectationNoteBlock,
    CenterContactBriefFormBlock,
    CenterContactReassuranceBlock,
    CenterWorkflowBriefForm
} from "../../components/center/blocks/contact/CenterContactBlocks";

// Global Contact Blocks
import {
    GlobalContactHeroBlock,
    GlobalContactPathsBlock,
    GlobalContactBriefFormBlock,
    GlobalWorkflowBriefForm,
    GlobalContactNextStepsBlock,
    GlobalContactVsCallBlock,
    GlobalContactFitReminderBlock,
    GlobalContactFaqBlock,
    GlobalContactSecondaryCtaBlock
} from "../../components/global/blocks/contact/GlobalContactBlocks";

export async function generateMetadata(): Promise<Metadata> {
    const hostname = await getHostname();
    const siteFamily = detectSiteFamily(hostname);

    if (siteFamily === "center") {
        const content = await getCenterPageContent('contact') as CenterContactContent;
        return {
            title: content.seo.title,
            description: content.seo.description,
        };
    }

    if (siteFamily === "global") {
        const { seo } = globalContactContent;
        return {
            title: seo.title,
            description: seo.description,
        };
    }

    return {};
}

export default async function ContactPage() {
    const hostname = await getHostname();
    const siteFamily = detectSiteFamily(hostname);

    // --- Center Family Branch ---
    if (siteFamily === "center") {
        const content = await getCenterPageContent('contact') as CenterContactContent;
        return (
            <CenterSiteShell>
                <main className="min-h-screen bg-white">
                    <CenterContactHeroBlock content={content.hero} />
                    <CenterContactWhatToShareBlock content={content.contextGuidance} />
                    <CenterContactNextStepsBlock content={content.briefingFlow} />
                    <CenterContactExpectationNoteBlock content={content.settingExpectations} />
                    
                    <CenterContactBriefFormBlock content={content.form}>
                        <CenterWorkflowBriefForm content={content.form} />
                    </CenterContactBriefFormBlock>

                    <CenterContactReassuranceBlock content={content.closingNote} />
                </main>
            </CenterSiteShell>
        );
    }

    // --- Global Family Branch ---
    if (siteFamily === "global") {
        const content = globalContactContent;
        return (
            <GlobalSiteShell>
                <GlobalContactHeroBlock content={content.hero} />
                <GlobalContactPathsBlock content={content.contactPaths} />
                
                <GlobalContactBriefFormBlock content={content.briefForm}>
                    <GlobalWorkflowBriefForm content={content.briefForm} />
                </GlobalContactBriefFormBlock>

                <GlobalContactNextStepsBlock content={content.whatHappensNext} />
                <GlobalContactVsCallBlock content={content.contactVsCall} />
                <GlobalContactFitReminderBlock content={content.fitReminder} />
                <GlobalContactFaqBlock content={content.faq} />
                <GlobalContactSecondaryCtaBlock content={content.secondaryCta} />
            </GlobalSiteShell>
        );
    }

    // --- Not Found for other families (e.g., tr) ---
    notFound();
}
