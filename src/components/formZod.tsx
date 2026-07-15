
import { useForm, type SubmitHandler } from 'react-hook-form'
import simulatedApi from '../api/api'
import { z } from 'zod'
import  { zodResolver } from '@hookform/resolvers/zod'

const formSchema = z.object({
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().min(1, "Last Name is required"),
  email: z.string().email("Invalid email address"),
  age: z.number().min(18, "You must be at least 18 years old"),
  gender: z.enum(["male", "female", "other"], {
    message: "Gender is required",
  }),
  address: z.object({
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
  }),

});

// Define FormData type based on schema
type FormData = z.infer<typeof formSchema>;
function ZodHook() {
  const { register, formState: { errors, isSubmitting }, handleSubmit, setError } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: 18,
      gender: "",
      address: { city: "", state: "" },
    }, resolver: zodResolver(formSchema)
  })

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    try {
      const response = await simulatedApi(data);
      console.log("Success:", response);
    } catch (error: any) {
      console.error("Error:", error);
      setError("root", {
        message: error.message,
      });
    }

  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>First Name</label>
          <input
            {...register("firstName")}
          />
          {errors.firstName && <span style={{ color: "red" }}>{errors.firstName.message}</span>}
        </div>
        <div>
          <label>LastName</label>
          <input
            {...register("lastName")}
          />
          {errors.lastName &&
            <p style={{ color: "red" }}>{errors.lastName.message}</p>}
        </div>
        <div>
          <label>Email</label>
          <input
            {...register("email")}
          />
          {errors.email &&
            <p style={{ color: "red" }}>{errors.email.message}</p>}
        </div>
        <div>
          <label>Age</label>
          <input
            type="number"
            {...register("age", { valueAsNumber: true })}
          />
          {errors.age &&
            <p style={{ color: "red" }}>{errors.age.message}</p>}
        </div>
        <div>
          <select {...register("gender")}>
            <option value="">Select..</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          {errors.gender && <p style={{ color: "red" }}>{errors.gender.message}</p>}
        </div>
        <div>
          <label>Address</label>
          <input
            {...register("address.city")}
            placeholder='city'
          />
          {errors.address?.city && (
            <p style={{ color: "orangered" }}>{errors.address.city.message}</p>
          )}

          <input
            {...register("address.state")}
            placeholder='state'
          />
          {errors.address?.state && (
            <p style={{ color: "orangered" }}>{errors.address.state.message}</p>
          )}
        </div>
        {errors.root && <p style={{ color: "red" }}>{errors.root.message}</p>}
        <div>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
    </>
  )
}

export default ZodHook
