import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Bell, Loader2, CheckCircle2 } from "lucide-react";
import { subscriptionService } from "@/services/api/subscriptionService";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner"; // Assuming sonner is set up, otherwise use alert

const phoneRegex = new RegExp(
    /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/
);

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().regex(phoneRegex, "Invalid phone number"),
    location: z.string().min(2, "Location is required"),
    preference: z.enum(["daily", "weekly", "critical", "all"], {
        required_error: "Please select a notification preference",
    }),
});

export function SubscriptionModal() {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            location: "",
            preference: "all",
        },
    });

    const handleOpenChange = (isOpen: boolean) => {
        setOpen(isOpen);
        if (!isOpen) {
            // Reset logic when closing manually
            setTimeout(() => {
                setIsSubmitted(false);
                form.reset();
            }, 300);
        }
    };


    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        try {
            await subscriptionService.subscribe(values as any);
            setIsSubmitted(true);
            toast.success("Subscribed successfully! Please check your email.");
        } catch (error: any) {
            console.error("Subscription failed:", error);
            const errorMessage = error?.data?.message || error?.message || "Failed to subscribe. Please try again.";
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="relative group rounded-full w-10 h-10 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-900 dark:text-white border border-slate-200 dark:border-white/10">
                    <Bell className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700">
                {isSubmitted ? (
                    <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in fade-in zoom-in duration-300">
                        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-2">
                            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                        </div>
                        <DialogTitle className="text-2xl font-bold text-center">Subscription Active!</DialogTitle>
                        <DialogDescription className="text-slate-500 dark:text-slate-400 text-center max-w-[80%]">
                            Thank you, <span className="text-slate-900 dark:text-slate-200 font-medium">{form.getValues("name")}</span>.
                            You will now receive <span className="text-emerald-500 dark:text-emerald-400">{form.getValues("preference")}</span> alerts for <span className="text-emerald-500 dark:text-emerald-400">{form.getValues("location")}</span>.
                        </DialogDescription>
                        <Button
                            className="mt-6 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white min-w-[150px]"
                            onClick={() => setOpen(false)}
                        >
                            Close
                        </Button>
                    </div>
                ) : (
                    <>
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 text-xl">
                                <Bell className="w-5 h-5 text-blue-400" />
                                Get Water Quality Alerts
                            </DialogTitle>
                            <DialogDescription className="text-slate-500 dark:text-slate-400">
                                Stay updated with real-time changes in your area's water quality.
                            </DialogDescription>
                        </DialogHeader>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-2">
                                <div className="space-y-4 max-h-[60vh] overflow-y-auto px-1">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-slate-700 dark:text-slate-300">Full Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="John Doe" {...field} className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500 text-slate-900 dark:text-white" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="phone"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-slate-700 dark:text-slate-300">Phone</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="+91 9876543210" {...field} className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500 text-slate-900 dark:text-white" />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="email"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-slate-700 dark:text-slate-300">Email</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="john@example.com" {...field} className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500 text-slate-900 dark:text-white" />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <FormField
                                        control={form.control}
                                        name="location"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-slate-700 dark:text-slate-300">Location</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="City or Area Name" {...field} className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500 text-slate-900 dark:text-white" />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="preference"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-slate-700 dark:text-slate-300">Notification Type</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
                                                            <SelectValue placeholder="Select preference" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                                                        <SelectItem value="daily">Daily Alerts</SelectItem>
                                                        <SelectItem value="weekly">Weekly Summary</SelectItem>
                                                        <SelectItem value="critical">Critical Only</SelectItem>
                                                        <SelectItem value="all">All Activities (Recommended)</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 mt-2" disabled={isLoading}>
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Subscribing...
                                        </>
                                    ) : (
                                        "Subscribe Now"
                                    )}
                                </Button>
                            </form>
                        </Form>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
