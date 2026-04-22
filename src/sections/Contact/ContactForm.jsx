import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import TextArea from '../../components/common/TextArea'
import { leadSchema } from '../../utils/validators'

const defaultValues = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  budget: '',
  message: '',
}

export default function ContactForm() {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm({ defaultValues, resolver: yupResolver(leadSchema) })

  const onSubmit = async (values) => {
    await new Promise((resolve) => window.setTimeout(resolve, 700))
    toast.success(`Thanks ${values.name}. Your consultation request is ready.`)
    reset(defaultValues)
  }

  return (
    <form className="form-shell" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <Input label="Full name" placeholder="Your name" {...register('name')} error={errors.name?.message} />
        <Input label="Email address" placeholder="you@example.com" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Phone number" placeholder="+1 555 120 1988" {...register('phone')} error={errors.phone?.message} />
        <div className="field">
          <label htmlFor="projectType">Project type</label>
          <select id="projectType" {...register('projectType')}>
            <option value="">Select a room</option>
            <option>Kitchen</option>
            <option>Bathroom</option>
            <option>Bedroom</option>
            <option>Living Room</option>
            <option>Whole Home</option>
          </select>
          {errors.projectType ? <span className="error-text">{errors.projectType.message}</span> : null}
        </div>
        <div className="field full">
          <label htmlFor="budget">Budget range</label>
          <select id="budget" {...register('budget')}>
            <option value="">Select budget range</option>
            <option>$15k - $35k</option>
            <option>$35k - $75k</option>
            <option>$75k - $150k</option>
            <option>$150k+</option>
          </select>
          {errors.budget ? <span className="error-text">{errors.budget.message}</span> : null}
        </div>
        <TextArea
          className="full"
          label="Project notes"
          placeholder="Tell us what you want to renovate, your timeline, and any must-have details."
          {...register('message')}
          error={errors.message?.message}
        />
      </div>
      <Button style={{ marginTop: 18, width: '100%' }} type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending Request...' : 'Submit Consultation Request'}
      </Button>
    </form>
  )
}
