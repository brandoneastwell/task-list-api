import {builder} from "../builder";
import {TaskListType} from "../schema";
import {z} from "zod";

builder.mutationField("addTaskList", (t) => t.prismaField({
    type: TaskListType,
    args: {
        name: t.arg.string({
            required: true,
            description: "The task list name",
            validate: {
                schema: z.string().min(1).max(100)
            }
        })
    },
    resolve: (query, parent, args, ctx, info) =>
        ctx.prisma.taskList.create({
            ...query,
            data: {
                name: args.name,
                createdAt: new Date(),
            }
        })
}));
