import { createServerFn } from "@tanstack/react-start";

export type RegistrationPayload = {
  name: string;
  phone: string;
  result: string;
  group: string;
  board: string;
  school: string;
  courses: string[];
  post: string;
};

export const submitRegistration = createServerFn({ method: "POST" })
  .validator((data: RegistrationPayload) => {
    if (!data.name?.trim()) throw new Error("নাম প্রয়োজন");
    if (!/^[0-9]{11}$/.test(data.phone?.trim() ?? "")) throw new Error("সঠিক ১১ ডিজিটের ফোন নাম্বার দাও");
    if (!data.result?.trim()) throw new Error("রেজাল্ট প্রয়োজন");
    if (!data.group?.trim()) throw new Error("বিভাগ সিলেক্ট করো");
    if (!data.board?.trim()) throw new Error("বোর্ড সিলেক্ট করো");
    if (!data.school?.trim()) throw new Error("স্কুলের নাম প্রয়োজন");
    if (!data.courses?.length) throw new Error("অন্তত একটি কোর্স অপশন সিলেক্ট করো");
    if (!data.post?.trim()) throw new Error("ফেসবুক পোস্টের লিংক দাও");
    return {
      name: data.name.trim(),
      phone: data.phone.trim(),
      result: data.result.trim(),
      group: data.group.trim(),
      board: data.board.trim(),
      school: data.school.trim(),
      courses: data.courses,
      post: data.post.trim(),
    };
  })
  .handler(async ({ data }) => {
    const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!webhook) {
      throw new Error(
        "GOOGLE_SHEETS_WEBHOOK_URL সেট করা নেই। Apps Script webhook URL .env-এ যোগ করো।",
      );
    }

    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        ...data,
        courses: data.courses.join(", "),
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(text || "শিটে ডেটা সেভ করা যায়নি। আবার চেষ্টা করো।");
    }

    return { ok: true as const };
  });
