"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react"
import { toast } from "sonner"

const personalSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  gender: z.string(),
  dob: z.string(),
})

const academicSchema = z.object({
  course: z.string(),
  batch: z.string(),
  previousQualification: z.string(),
  percentage: z.string(),
})

export default function AdmissionFormWizard() {
  const [step, setStep] = React.useState(1)

  const personalForm = useForm<z.infer<typeof personalSchema>>({
    resolver: zodResolver(personalSchema),
    defaultValues: {
      firstName: "", lastName: "", email: "", phone: "", gender: "", dob: ""
    }
  })

  const academicForm = useForm<z.infer<typeof academicSchema>>({
    resolver: zodResolver(academicSchema),
    defaultValues: {
      course: "", batch: "", previousQualification: "", percentage: ""
    }
  })

  const onPersonalSubmit = (data: z.infer<typeof personalSchema>) => {
    setStep(2)
  }

  const onAcademicSubmit = (data: z.infer<typeof academicSchema>) => {
    setStep(3)
    toast.success("Admission Form Submitted Successfully!")
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">New Admission</h2>
        <p className="text-muted-foreground">Complete the multi-step form to enroll a new student.</p>
      </div>

      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary -z-10 transition-all duration-500" style={{ width: `${(step - 1) * 50}%` }} />
        
        {[1, 2, 3].map((s) => (
          <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 bg-background transition-colors ${step >= s ? 'border-primary text-primary' : 'border-muted-foreground text-muted-foreground'}`}>
            {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Enter the student's personal details.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...personalForm}>
              <form onSubmit={personalForm.handleSubmit(onPersonalSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={personalForm.control} name="firstName" render={({ field }) => (
                    <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={personalForm.control} name="lastName" render={({ field }) => (
                    <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={personalForm.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="john@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={personalForm.control} name="phone" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+91 9876543210" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <div className="flex justify-end mt-6">
                  <Button type="submit">Next Step <ChevronRight className="ml-2 h-4 w-4" /></Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Academic Enrollment</CardTitle>
            <CardDescription>Select the course and batch for the student.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...academicForm}>
              <form onSubmit={academicForm.handleSubmit(onAcademicSubmit)} className="space-y-4">
                <FormField control={academicForm.control} name="course" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Course Selection</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select a course" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="btech">B.Tech Computer Science</SelectItem>
                        <SelectItem value="mba">MBA</SelectItem>
                        <SelectItem value="bca">BCA</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={academicForm.control} name="batch" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Batch Selection</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select a batch" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                        <SelectItem value="evening">Evening (4 PM - 7 PM)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="flex justify-between mt-6">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}><ChevronLeft className="mr-2 h-4 w-4" /> Previous</Button>
                  <Button type="submit">Submit Admission</Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card className="border-green-500/20 bg-green-500/5">
          <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-green-600">Admission Successful!</h3>
            <p className="text-muted-foreground">The student has been enrolled and an admission number has been generated.</p>
            <div className="pt-4 flex gap-4">
              <Button variant="outline" onClick={() => setStep(1)}>Register Another</Button>
              <Button onClick={() => window.location.href = "/dashboard/finance"}>Proceed to Fee Payment</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
