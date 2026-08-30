# GraphContext External Eval Summary

| Repo | Query | Top Hit | Verdict | Notes |
|---|---|---|---|---|
| express | Where are route handlers attached to the app? | lib/application.js | good | ignore rules removed examples/tests noise |
| express | Where does Express define router behavior? | lib/application.js | good | core routing file surfaced |
| fastapi | Where are routes defined? | fastapi/routing.py | good | surfaced APIRoute/APIRouter and core routing implementation |
| fastapi | How does dependency injection work? | fastapi/dependencies/utils.py | partial | found core dependency machinery, but docs/tutorial files still compete heavily |
| react | How are hooks implemented? | packages/react-reconciler/src/ReactFiberHooks.js | partial | found the real runtime hooks file, but eslint-plugin-react-hooks files competed heavily |
| react | Where is rendering scheduled? | packages/react-reconciler/src/ReactFiberRootScheduler.js | good | surfaced ensureRootIsScheduled / ensureScheduleIsScheduled in the core reconciler scheduler |
| langchain | How are agents constructed? | libs/langchain_v1/langchain/agents/factory.py | good | surfaced create_agent and the main agent factory path cleanly |
| langchain | How is memory handled? | libs/langchain/langchain_classic/memory/summary.py | partial | found the memory subsystem cleanly, but split across several memory classes rather than one dominant implementation file |
