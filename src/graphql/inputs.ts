import {builder} from "./builder";
import {taskTitleSchema, uuidSchema} from "./validation/schema";

export const UpdateTaskInput = builder.inputType('UpdateTaskInput', {
    fields: (t) => ({
        title: t.string({
            required: false,
            validate: {
                schema: taskTitleSchema
            }
        }),
        completed: t.boolean({
            required: false
        })
    })
})