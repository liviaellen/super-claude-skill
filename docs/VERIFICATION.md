# Project verification playbook

> Replace these placeholders with your actual project commands. Do not run placeholders.

| Stage | Project command / method | Expected result |
| --- | --- | --- |
| Dependency setup | [documented setup] | Reproducible test environment |
| Static checks | [lint, typecheck] | Zero relevant errors |
| Unit tests | [test command] | Focused suite passes |
| Integration tests | [service/fixture setup and command] | Dependencies behave correctly |
| E2E tests | [browser, simulator, API or other method] | Critical flows pass |
| Performance | [benchmark and representative workload] | Agreed target met |

Test environment: [local or isolated cloud].
Fixture data: [safe fixture location].
Service health check: [URL/command].
Cleanup: [owned test processes/resources only].
CI evidence: [workflow path and links].
Manual checks: [steps and owner].

For each substantive change, list the expected outcomes and report real evidence, including anything that could not be checked.
