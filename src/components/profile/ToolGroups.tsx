import type { Tool, ToolGroup } from "@/data/profile";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ToolLogo } from "@/components/ui/ToolLogo";

const MARK_CLASS = "h-6 w-6 shrink-0 text-accent";

function ToolItem({ tool }: { tool: Tool }) {
  return (
    <li className="flex min-w-0 items-center gap-2 text-sm font-semibold text-slate-900 min-[360px]:gap-3 min-[360px]:text-base">
      {"logo" in tool ? <ToolLogo name={tool.logo} className={MARK_CLASS} /> : <Icon name={tool.icon} className={MARK_CLASS} />}
      {tool.name}
    </li>
  );
}

/** Les outils rangés par rôle : ce que fait chaque groupe, puis ses technologies. */
export function ToolGroups({ groups }: { groups: ToolGroup[] }) {
  return (
    // Deux grands groupes, puis trois petits : 6 colonnes sur grand écran
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      {groups.map((group, i) => (
        <li
          key={group.title}
          className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} sm:max-lg:last:col-span-2`}
        >
          <Reveal delay={i * 70} className="h-full">
            <div className="panel panel-hover flex h-full flex-col gap-5 p-5 sm:p-6">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">{group.title}</h3>
                <p className="mt-1 text-slate-600">{group.text}</p>
              </div>
              <ul className="mt-auto grid grid-cols-2 gap-x-2 gap-y-4 min-[360px]:gap-x-4 pt-2">
                {group.tools.map((tool) => (
                  <ToolItem key={tool.name} tool={tool} />
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
