import PrivacySettingsCard from '@/components/settings/privacy-settings-card';
import EmergencyContactsCard from '@/components/settings/emergency-contacts-card';

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <header>
        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage your security and privacy preferences.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-1 xl:grid-cols-2">
        <PrivacySettingsCard />
        <EmergencyContactsCard />
      </div>
    </div>
  );
}
