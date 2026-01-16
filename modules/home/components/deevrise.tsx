import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Terminal, ArrowUpRight } from 'lucide-react';


export const Deevrise = () => (
  <section id="deevrise" className="py-24 bg-[#0B1120] text-white border-b border-border">
    <Container>
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-indigo-400 mb-6">
            <Terminal className="w-5 h-5" />
            <span className="font-mono text-sm font-bold">Powered by Pixora</span>
          </div>
          
          <h2 className="text-4xl font-bold mb-6">Deevrise Platform</h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Our contribution to the developer ecosystem. Deevrise is a roadmap and learning platform 
            equipped with tools to help developers navigate their careers and master new technologies.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-8">
            {['Developer Roadmaps', 'Learning Tools', 'Community', 'Resources'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-white rounded-full text-xs text-primary">
                {tag}
              </span>
            ))}
          </div>
          
          <Button className="bg-indigo-500 hover:bg-indigo-400 text-white border-0">
            Visit Deevrise.com <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Abstract Code Visual */}
        <div className="flex-1 w-full">
            <div className="rounded-lg bg-white/5 border border-white/10 p-6 font-mono text-xs text-slate-400 leading-loose">
                <p><span className="text-purple-400">const</span> developer = <span className="text-yellow-300">await</span> deevrise.<span className="text-blue-400">init</span>();</p>
                <p>developer.<span className="text-blue-400">setRoadmap</span>(<span className="text-green-400">'FullStack'</span>);</p>
                <p className="text-slate-600">Accessing premium tools...</p>
                <p>developer.<span className="text-blue-400">masterSkill</span>(<span className="text-green-400">'Next.js'</span>);</p>
            </div>
        </div>
      </div>
    </Container>
  </section>
);