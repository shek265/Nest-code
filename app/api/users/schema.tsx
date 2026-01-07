import { z} from 'zod';

const userObject = z.object({
    name: z.string().min(3).max(7),
    email: z.email()
})

export default userObject;