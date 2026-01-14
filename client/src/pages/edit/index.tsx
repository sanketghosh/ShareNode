// packages
import { toast } from "sonner";
import "@blocknote/shadcn/style.css";
import "@blocknote/core/fonts/inter.css";
import { useForm } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { BlockNoteView } from "@blocknote/shadcn";
import { useCreateBlockNote } from "@blocknote/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2Icon, NotebookPenIcon, RssIcon } from "lucide-react";

// components
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import * as Form from "@/components/ui/form";
import * as Tabs from "@/components/ui/tabs";
import * as Card from "@/components/ui/card";
import * as Label from "@/components/ui/label";
import * as Badge from "@/components/ui/badge";
import * as Input from "@/components/ui/input";
import * as Button from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { MultiSelect } from "@/components/ui/multi-selector";
import * as DropdownMenu from "@/components/ui/dropdown-menu";

// local modules
import { PostStatusEnum } from "@/types";
import {
  MutateBlogSchema,
  type MutateBlogSchemaType,
} from "@/pages/write/schemas/write-blog.schema";
import { useTheme } from "@/providers/theme-provider";
import { queryTags } from "@/pages/tags/query-tags";
import { queryCategory } from "@/pages/categories/query-category";
import { singlePostQuery } from "@/pages/single-blog/single-post-query";
import { editPostAction } from "@/pages/edit/actions/edit.actions";

export default function Edit() {
  const { id } = useParams<{ id: string }>();

  const { single_post_data } = singlePostQuery(id!);

  const queryClient = useQueryClient();

  const editor = useCreateBlockNote();
  const { theme } = useTheme();
  const { total_tags } = queryTags();
  const { total_categories } = queryCategory();

  /*  const tag_options = total_tags.map((tag) => ({
    label: tag.name,
    value: tag.id,
  })); */

  const tag_options = useMemo(
    () =>
      total_tags.map((tag) => ({
        label: tag.name,
        value: tag.id,
      })),
    [total_tags],
  );

  const category_options = total_categories.map((category) => ({
    label: category.name,
    value: category.id,
  }));

  const form = useForm<MutateBlogSchemaType>({
    resolver: zodResolver(MutateBlogSchema),
    defaultValues: {
      title: "",
      content: "",
      categoryId: "",
      tagIds: [],
      postStatus: false,
    },
  });

  /* useEffect(() => {
    if (!single_post_data || tag_options.length === 0) return;

    form.reset({
      title: single_post_data.title,
      content: single_post_data.content,
      categoryId: single_post_data.category.id,
      tagIds: single_post_data.tags.map((t) => t.id),
      postStatus:
        single_post_data.postStatus === PostStatusEnum.Published ? true : false,
    });
  }, [single_post_data, tag_options, form]); */

  useEffect(() => {
    // Check if we have both the post data AND the tags to map against
    if (single_post_data && total_tags.length > 0) {
      form.reset({
        title: single_post_data.title,
        content: single_post_data.content,
        categoryId: single_post_data.category.id,
        // Map IDs explicitly and ensure it's an array
        tagIds: single_post_data.tags?.map((t) => t.id) || [],
        postStatus: single_post_data.postStatus === PostStatusEnum.Published,
      });
    }
  }, [single_post_data, total_tags, form]);

  useEffect(() => {
    if (!single_post_data?.content) return;

    async function loadContent() {
      const blocks = await editor.tryParseHTMLToBlocks(
        single_post_data?.content!,
      );

      editor.replaceBlocks(editor.document, blocks);
    }

    loadContent();
  }, [single_post_data, editor]);

  useEffect(() => {
    return editor.onChange(async () => {
      const html = await editor.blocksToFullHTML(editor.document);
      form.setValue("content", html, { shouldValidate: true });
    });
  }, [editor, form]);

  const mutation = useMutation({
    // mutationKey: ["blog-post-mutation"],
    mutationFn: editPostAction,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["list-posts", "get-single-post"],
      });
      toast.success("Post has been updated.");
    },
    onError: () => {
      toast.error("Something went wrong! Could not update post.");
    },
  });

  function blogPostHandler(data: MutateBlogSchemaType) {
    const payload = {
      ...data,
      postStatus: data.postStatus
        ? PostStatusEnum.Published
        : PostStatusEnum.Draft,
    };

    mutation.mutate({
      id: id!,
      data: payload,
    });
  }

  /*  editor.onChange(async () => {
    const html = await editor.blocksToFullHTML(editor.document);
    form.setValue("content", html, { shouldValidate: true });
  }); */

  const publishBoxSelect = form.watch().postStatus;

  return (
    <div>
      <Form.Form {...form}>
        <form
          onSubmit={form.handleSubmit(blogPostHandler)}
          className="space-y-8"
        >
          <Form.FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <Form.FormItem>
                <Form.FormLabel>Blog Title</Form.FormLabel>
                <Form.FormControl>
                  <Input.Input
                    {...field}
                    placeholder="How to build a image converter using WASM ?"
                    type="text"
                    disabled={mutation.isPending}
                  />
                </Form.FormControl>
                <Form.FormMessage />
              </Form.FormItem>
            )}
          />
          <Form.FormField
            control={form.control}
            name="content"
            render={() => (
              <Form.FormItem>
                <Form.FormLabel>Content</Form.FormLabel>
                <Form.FormControl>
                  <div className="rounded-md border">
                    <BlockNoteView
                      editor={editor}
                      shadCNComponents={{
                        Button,
                        Badge,
                        Label,
                        Form,
                        Input,
                        DropdownMenu,
                        Tabs,
                        Card,
                      }}
                      aria-disabled={mutation.isPending}
                      theme={theme}
                    />
                  </div>
                </Form.FormControl>
                <Form.FormMessage />
              </Form.FormItem>
            )}
          />
          <Form.FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <Form.FormItem>
                <Form.FormLabel>Category</Form.FormLabel>
                <Form.FormControl>
                  <NativeSelect {...field}>
                    <NativeSelectOption value="">
                      Select a category
                    </NativeSelectOption>

                    {category_options.map((d) => (
                      <NativeSelectOption
                        className="w-full"
                        key={d.label}
                        value={d.value}
                        disabled={mutation.isPending}
                      >
                        {d.label}
                      </NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Form.FormControl>
                <Form.FormMessage />
              </Form.FormItem>
            )}
          />
          <Form.FormField
            control={form.control}
            name="tagIds"
            render={({ field }) => (
              <Form.FormItem>
                <Form.FormLabel>Select Tags (Minimum One)</Form.FormLabel>

                <Form.FormControl>
                  <MultiSelect
                    options={tag_options}
                    value={field.value ?? []}
                    onValueChange={field.onChange}
                    placeholder="React, Cloud, Docker"
                  />
                </Form.FormControl>
                <Form.FormMessage />
              </Form.FormItem>
            )}
          />
          <Form.FormField
            control={form.control}
            name="postStatus"
            render={({ field }) => (
              <Form.FormItem>
                {/* <Form.FormLabel>Select Tags (Minimum One)</Form.FormLabel> */}

                <Form.FormControl>
                  <Label.Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-blue-600 has-[[aria-checked=true]]:bg-blue-50 dark:has-[[aria-checked=true]]:border-blue-900 dark:has-[[aria-checked=true]]:bg-blue-950">
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
                      disabled={mutation.isPending}
                    />
                    <div className="grid gap-1.5 font-normal">
                      <p className="text-sm leading-none font-medium capitalize">
                        Check the box to publish
                      </p>
                      <p className="text-muted-foreground text-sm">
                        If unchecked, the post will be saved as a draft.
                      </p>
                    </div>
                  </Label.Label>
                </Form.FormControl>
                <Form.FormMessage />
              </Form.FormItem>
            )}
          />
          <div className="space-x-3">
            <Button.Button type="submit" className="capitalize">
              {mutation.isPending ? (
                <>
                  <Loader2Icon className="animate-spin" />
                  Loading
                </>
              ) : publishBoxSelect ? (
                <>
                  <RssIcon />
                  Publish Blog
                </>
              ) : (
                <>
                  <NotebookPenIcon />
                  Save To Draft
                </>
              )}
            </Button.Button>
            {/*  <Button.Button variant="secondary" type="button">
              <SaveIcon />
              Save To Draft
            </Button.Button> */}
          </div>
        </form>
      </Form.Form>
    </div>
  );
}
