'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function CompetitorSelector() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium">Compare against:</span>
      <Select defaultValue="rival-corp">
        <SelectTrigger className="w-full md:w-[240px]">
          <SelectValue placeholder="Select a competitor" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="rival-corp">Rival Corp</SelectItem>
          <SelectItem value="acme-pharma">Acme Pharma</SelectItem>
          <SelectItem value="global-health">Global Health Inc.</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
