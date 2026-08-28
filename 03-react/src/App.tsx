import { useState } from "react";
import "./index.css";
import { Bai02JSX } from "./lessons/02-jsx/Bai.js";
import { Bai02JSX as Bai02S } from "./lessons/02-jsx/BaiSolution.js";
import { Bai03ComponentProps } from "./lessons/03-component-props/Bai.js";
import { Bai03ComponentProps as Bai03S } from "./lessons/03-component-props/BaiSolution.js";
import { Bai04StateSuKien } from "./lessons/04-state-su-kien/Bai.js";
import { Bai04StateSuKien as Bai04S } from "./lessons/04-state-su-kien/BaiSolution.js";
import { Bai05RenderDong } from "./lessons/05-render-dong/Bai.js";
import { Bai05RenderDong as Bai05S } from "./lessons/05-render-dong/BaiSolution.js";
import { Bai06Form } from "./lessons/06-form/Bai.js";
import { Bai06Form as Bai06S } from "./lessons/06-form/BaiSolution.js";
import { Bai07UseEffect } from "./lessons/07-use-effect/Bai.js";
import { Bai07UseEffect as Bai07S } from "./lessons/07-use-effect/BaiSolution.js";
import { Bai08UseRef } from "./lessons/08-use-ref/Bai.js";
import { Bai08UseRef as Bai08S } from "./lessons/08-use-ref/BaiSolution.js";
import { Bai09UseMemoCallback } from "./lessons/09-use-memo-use-callback/Bai.js";
import { Bai09UseMemoCallback as Bai09S } from "./lessons/09-use-memo-use-callback/BaiSolution.js";
import { Bai10Context } from "./lessons/10-context/Bai.js";
import { Bai10Context as Bai10S } from "./lessons/10-context/BaiSolution.js";
import { Bai11CustomHook } from "./lessons/11-custom-hook/Bai.js";
import { Bai11CustomHook as Bai11S } from "./lessons/11-custom-hook/BaiSolution.js";
import { Bai12ReactTS } from "./lessons/12-react-ts/Bai.js";
import { Bai12ReactTS as Bai12S } from "./lessons/12-react-ts/BaiSolution.js";
import { Bai13DuAnTodo } from "./lessons/13-du-an-todo/Bai.js";
import { Bai13DuAnTodo as Bai13S } from "./lessons/13-du-an-todo/BaiSolution.js";
import { Bai14RenderModel } from "./lessons/14-render-model-va-state/Bai.js";
import { Bai14RenderModel as Bai14S } from "./lessons/14-render-model-va-state/BaiSolution.js";
import { Bai15UseReducer } from "./lessons/15-usereducer-va-state-machine/Bai.js";
import { Bai15UseReducer as Bai15S } from "./lessons/15-usereducer-va-state-machine/BaiSolution.js";
import { Bai16AsyncConcurrency } from "./lessons/16-async-effect-va-concurrency/Bai.js";
import { Bai16AsyncConcurrency as Bai16S } from "./lessons/16-async-effect-va-concurrency/BaiSolution.js";
import { Bai17ExternalStore } from "./lessons/17-external-store-va-sync-external-store/Bai.js";
import { Bai17ExternalStore as Bai17S } from "./lessons/17-external-store-va-sync-external-store/BaiSolution.js";
import { Bai18ErrorBoundarySuspense } from "./lessons/18-error-boundary-va-suspense/Bai.js";
import { Bai18ErrorBoundarySuspense as Bai18S } from "./lessons/18-error-boundary-va-suspense/BaiSolution.js";
import { Bai19RefsPortalsOptimistic } from "./lessons/19-refs-portals-va-optimistic-ui/Bai.js";
import { Bai19RefsPortalsOptimistic as Bai19S } from "./lessons/19-refs-portals-va-optimistic-ui/BaiSolution.js";
import { Bai20ChatDashboard } from "./lessons/20-chat-dashboard-capstone/Bai.js";
import { Bai20ChatDashboard as Bai20S } from "./lessons/20-chat-dashboard-capstone/BaiSolution.js";

const BAI_HOC = [
  { so: "02", ten: "JSX", Bai: Bai02JSX, BaiS: Bai02S },
  {
    so: "03",
    ten: "Component & Props",
    Bai: Bai03ComponentProps,
    BaiS: Bai03S,
  },
  { so: "04", ten: "State & sự kiện", Bai: Bai04StateSuKien, BaiS: Bai04S },
  { so: "05", ten: "Render động", Bai: Bai05RenderDong, BaiS: Bai05S },
  { so: "06", ten: "Form", Bai: Bai06Form, BaiS: Bai06S },
  { so: "07", ten: "useEffect", Bai: Bai07UseEffect, BaiS: Bai07S },
  { so: "08", ten: "useRef", Bai: Bai08UseRef, BaiS: Bai08S },
  {
    so: "09",
    ten: "useMemo & useCallback",
    Bai: Bai09UseMemoCallback,
    BaiS: Bai09S,
  },
  { so: "10", ten: "Context", Bai: Bai10Context, BaiS: Bai10S },
  { so: "11", ten: "Custom Hook", Bai: Bai11CustomHook, BaiS: Bai11S },
  { so: "12", ten: "React + TypeScript", Bai: Bai12ReactTS, BaiS: Bai12S },
  { so: "13", ten: "📝 Dự án Todo", Bai: Bai13DuAnTodo, BaiS: Bai13S },
  {
    so: "14",
    ten: "Render Model & State",
    Bai: Bai14RenderModel,
    BaiS: Bai14S,
  },
  {
    so: "15",
    ten: "useReducer & State Machine",
    Bai: Bai15UseReducer,
    BaiS: Bai15S,
  },
  {
    so: "16",
    ten: "Async & Concurrency",
    Bai: Bai16AsyncConcurrency,
    BaiS: Bai16S,
  },
  { so: "17", ten: "External Store", Bai: Bai17ExternalStore, BaiS: Bai17S },
  {
    so: "18",
    ten: "Error Boundary & Suspense",
    Bai: Bai18ErrorBoundarySuspense,
    BaiS: Bai18S,
  },
  {
    so: "19",
    ten: "Refs, Portal & Optimistic UI",
    Bai: Bai19RefsPortalsOptimistic,
    BaiS: Bai19S,
  },
  { so: "20", ten: "💬 Chat Dashboard", Bai: Bai20ChatDashboard, BaiS: Bai20S },
];

export default function App() {
  const [baiHienTai, setBaiHienTai] = useState(0);
  const [xemDapAn, setXemDapAn] = useState(false);
  const bai = BAI_HOC[baiHienTai];
  if (!bai) return null;
  const NdungHienThi = xemDapAn ? bai.BaiS : bai.Bai;

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>⚛️ React từ đầu</h2>
        <ul>
          {BAI_HOC.map((b, i) => (
            <li key={b.so}>
              <button
                className={i === baiHienTai ? "active" : ""}
                onClick={() => {
                  setBaiHienTai(i);
                  setXemDapAn(false);
                }}
              >
                Bài {b.so}: {b.ten}
              </button>
            </li>
          ))}
        </ul>
        <div
          style={{
            marginTop: 24,
            borderTop: "1px solid #334155",
            paddingTop: 12,
          }}
        >
          <button
            style={{
              width: "100%",
              textAlign: "left",
              background: xemDapAn ? "#1e40af" : "none",
              border: "none",
              color: "#e2e8f0",
              padding: "7px 10px",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
            onClick={() => setXemDapAn(!xemDapAn)}
          >
            {xemDapAn ? "📖 Xem đề bài" : "🔑 Xem đáp án"}
          </button>
        </div>
      </aside>
      <main className="main">
        <NdungHienThi />
      </main>
    </div>
  );
}
