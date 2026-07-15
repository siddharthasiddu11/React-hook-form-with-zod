
import { useForm, type SubmitHandler } from 'react-hook-form'
import simulatedApi from '../api/api'
import type { FormData } from '../types'

function ReactHook() {
  const { register, formState: { errors, isSubmitting }, handleSubmit, setError } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: 18,
      gender: "",
      address: { city: "", state: "" },
      hobbies: [{ name: "" }],
      startDate: new Date(),
      subscribe: false,
      referral: "",
    }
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
            {...register("firstName", { required: "FirstName is required" })}
          />
          {errors.firstName && <span style={{ color: "red" }}>{errors.firstName.message}</span>}
        </div>
        <div>
          <label>LastName</label>
          <input
            {...register("lastName", { required: "LastName is required" })}
          />
          {errors.lastName &&
            <p style={{ color: "red" }}>{errors.lastName.message}</p>}
        </div>
        <div>
          <label>Email</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" },
            })}
          />
          {errors.email &&
            <p style={{ color: "red" }}>{errors.email.message}</p>}
        </div>
        <div>
          <label>Age</label>
          <input
            {...register("age", {
              required: "Age is required",
              min: { value: 18, message: "Age is invalid" }
            })}
          />
          {errors.age &&
            <p style={{ color: "red" }}>{errors.age.message}</p>}
        </div>
        <div>
          <select {...register("gender", { required: "Gender is required" })}>
            <option value="">Select..</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          {errors.gender && <p style={{ color: "red" }}>{errors.gender.message}</p>}
        </div>
        <div>
          <label>Address</label>
          <input
            {...register("address.city", { required: "City is required" })}
            placeholder='city'
          />
          {errors.address?.city && (
            <p style={{ color: "orangered" }}>{errors.address.city.message}</p>
          )}

          <input
            {...register("address.state", { required: "State is Req" })}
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

export default ReactHook
