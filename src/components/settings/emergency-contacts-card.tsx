'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Users, AlertTriangle } from 'lucide-react';
import useLocalStorage from '@/hooks/use-local-storage';
import type { EmergencyContact } from '@/lib/types';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  contact: z.string().min(5, 'Contact info (email/phone) is required.'),
});

export default function EmergencyContactsCard() {
  const [contacts, setContacts] = useLocalStorage<EmergencyContact[]>('emergencyContacts', []);

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', contact: '' },
  });

  function addContact(data: z.infer<typeof contactSchema>) {
    const newContact: EmergencyContact = { id: uuidv4(), ...data };
    setContacts([...contacts, newContact]);
    form.reset();
  }

  function deleteContact(id: string) {
    setContacts(contacts.filter((contact) => contact.id !== id));
  }

  return (
    <Card>
      <CardHeader>
         <div className="flex items-start gap-4">
            <div className="bg-primary/10 p-2 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle>Emergency Contacts</CardTitle>
                <CardDescription>
                Add contacts who will be notified if suspicious activity is detected.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(addContact)} className="flex flex-col md:flex-row items-start gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="flex-1 w-full">
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contact"
              render={({ field }) => (
                <FormItem className="flex-1 w-full">
                  <FormLabel>Email or Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., user@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="self-end mt-2 md:mt-0 md:self-center">
              <Plus className="mr-2 h-4 w-4" /> Add
            </Button>
          </form>
        </Form>

        <div className="space-y-2">
            <h4 className="text-sm font-medium">Your Contacts</h4>
            {contacts.length === 0 ? (
                <div className="text-center text-sm text-muted-foreground border-2 border-dashed rounded-lg p-8">
                    <AlertTriangle className="mx-auto h-8 w-8 text-muted-foreground mb-2"/>
                    <p>No emergency contacts added yet.</p>
                </div>
            ) : (
                <ul className="space-y-2">
                {contacts.map((contact) => (
                    <li key={contact.id} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                    <div className="flex flex-col">
                        <span className="font-medium">{contact.name}</span>
                        <span className="text-sm text-muted-foreground">{contact.contact}</span>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteContact(contact.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                        <span className="sr-only">Delete contact</span>
                    </Button>
                    </li>
                ))}
                </ul>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
