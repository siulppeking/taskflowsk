import { useForm } from 'react-hook-form'
import { useTask } from '../context/TaskContext';
import { useNavigate } from 'react-router-dom';

export const TaskNew = () => {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm();

    const { createTask, isSubmitting, error } = useTask();

    const onSubmit = async (data) => {     
        
        const newTask = await createTask(data);
        if (newTask) {
            navigate('/task');
        }
    }

    return (
        <div>
            <h1>Create New Task</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="title">Title</label>
                    <input type="text" id="title" name="title"
                        {...register("title", {
                            required: "Title is required",
                            minLength: {
                                value: 3,
                                message: "Title must be at least 3 characters long",
                            },
                            maxLength: {
                                value: 100,
                                message: "Title must be at most 100 characters long",
                            }
                        })} />
                    {errors.title && <p style={{ color: 'red' }}>{errors.title.message}</p>}
                </div>
                <div>
                    <label htmlFor="description">Description</label>
                    <textarea id="description" name="description"
                        {...register("description", {
                            maxLength: {
                                value: 500,
                                message: "Description must be at most 500 characters long",
                            }
                        })} ></textarea>
                    {errors.description && <p style={{ color: 'red' }}>{errors.description.message}</p>}
                </div>
                <div>
                    <label htmlFor="priority">Priority</label>
                    <select id="priority" name="priority"
                        {...register("priority")}>
                        <option value="">Select priority</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                    {errors.priority && <p style={{ color: 'red' }}>{errors.priority.message}</p>}
                </div>
                <div>
                    <label htmlFor="dueDate">Due Date</label>
                    <input type="date" id="dueDate" name="dueDate"
                        {...register("dueDate")} />
                    {errors.dueDate && <p style={{ color: 'red' }}>{errors.dueDate.message}</p>}
                </div>
                <div>
                    <label htmlFor="status">Status</label>
                    <select id="status" name="status"
                        {...register("status")}>
                        <option value="">Select status</option>
                        <option value="pending">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Done</option>
                    </select>
                    {errors.status && <p style={{ color: 'red' }}>{errors.status.message}</p>}
                </div>
                <button type="submit">Create Task</button>
            </form>
        </div>
    )
}
