import ContributionCard from "./ContributionCard";
import useGitHubContributions from "../../../hooks/useGitHubContributions";
import type { ReactNode } from "react";

export default function GitHubCard({ weeks, tabs }: { weeks?: number; tabs?: ReactNode }) {
  const data = useGitHubContributions("syxherr");
  if (!data) return null;
  return (
    <ContributionCard
    weeks={weeks}
    tabs={tabs}
      label="GitHub activity"
      linkLabel="GitHub"
      href="https://github.com/syxherr"
      days={data.days}
      total={data.total}
    />
  );
}