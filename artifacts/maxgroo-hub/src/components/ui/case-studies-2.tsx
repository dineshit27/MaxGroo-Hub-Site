import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SectionBadge } from "@/components/ui/section-badge";

interface CaseStudies2Props {
  className?: string;
}

const CaseStudies2 = ({ className }: CaseStudies2Props) => {
  return (
    <section className={cn("py-20", className)}>
      <div className="main-container">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="📊" label="Voices of Growth" />
          </div>
          <h2 className="my-3 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            Real results from <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">users</span>
          </h2>
          <p className="text-base text-muted-foreground">
            Discover how our platform drives measurable success.
          </p>
        </div>
        <div className="mt-20">
          <div className="grid gap-16 lg:grid-cols-3 xl:gap-24">
            <div className="flex flex-col gap-10 border-border sm:flex-row lg:col-span-2 lg:border-r lg:pr-16 xl:pr-24">
              <img
                src="https://i.pinimg.com/1200x/eb/9a/f6/eb9af66c4de2f8b48275bf331edbbfc3.jpg"
                alt="placeholder"
                className="aspect-29/35 h-full w-full max-w-60 rounded-2xl object-cover"
              />
              <div className="flex h-full flex-col justify-between gap-10">
                <q className="sm:text-xl">
                  MaxGroo Hub designed and developed a highly professional business website for our construction firm. It perfectly showcases our projects and has significantly boosted our online presence.
                </q>
                <div className="flex items-end gap-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-lg font-semibold text-foreground">
                      Deepak A
                    </p>
                    <p className="text-muted-foreground">Executive Officer</p>
                  </div>
                  <img
                    src="/mrb.png"
                    alt="logo"
                    className="h-20 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-10 self-center lg:flex-col">
              <div className="flex flex-col gap-2">
                <p className="text-4xl font-medium text-foreground sm:text-5xl">
                  94%
                </p>
                <p className="font-semibold text-foreground">
                  Customer Satisfaction
                </p>
                <p className="text-muted-foreground">From verified reviews</p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-4xl font-medium text-foreground sm:text-5xl">
                  2.0x
                </p>
                <p className="font-semibold text-foreground">Lead Generation</p>
                <p className="text-muted-foreground">Within first quarter</p>
              </div>
            </div>
          </div>
          <Separator className="my-20" />
          <div className="grid gap-16 lg:grid-cols-3 xl:gap-24">
            <div className="flex flex-col gap-10 border-border sm:flex-row lg:col-span-2 lg:border-r lg:pr-16 xl:pr-24">
              <img
                src="https://i.pinimg.com/1200x/71/08/1b/71081b3988fa1c62683288b844da1016.jpg"
                alt="placeholder"
                className="aspect-29/35 h-full w-full max-w-60 rounded-2xl object-cover"
              />
              <div className="flex h-full flex-col justify-between gap-10">
                <q className="sm:text-xl">
                  My AI-powered product was developed with the support of MG Hub. Their guidance, technical expertise, & constant support made the entire development process smooth & successful.
                </q>
                <div className="flex items-end gap-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-lg font-semibold text-foreground">
                      Jeya Sakthi P
                    </p>
                    <p className="text-muted-foreground">AI Research & Developer</p>
                  </div>
                  <img
                    src="/neuro.png"
                    alt="logo"
                    className="h-16 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-10 self-center lg:flex-col">
              <div className="flex flex-col gap-2">
                <p className="text-4xl font-medium text-foreground sm:text-5xl">
                  3.2x
                </p>
                <p className="font-semibold text-foreground">User Engagement</p>
                <p className="text-muted-foreground">
                  Lead Generation gains
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-4xl font-medium text-foreground sm:text-5xl">
                  87%
                </p>
                <p className="font-semibold text-foreground">
                  Reduced Task Time
                </p>
                <p className="text-muted-foreground">Across all projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies2;
