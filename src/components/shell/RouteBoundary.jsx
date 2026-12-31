import { Component } from "react";
import { PHONE_NUMBER } from "../../constants/contact/PhoneNumberConstants";
import { telHref } from "../../utils/contact/ContactLinkUtility";
import { MAIN_ID } from "../../constants/landmarks/LandmarkConstants";
import ChartGround from "../charts/ChartGround";
import Button from "../ui/Button";
import { Container } from "../ui/Container";
import { PhoneIcon } from "../ui/PhoneIcon";

// A deploy can replace the route files while a tab is open, so the next route
// fails to load. One reload fetches the new names; the flag stops a reload loop.
const RELOAD_FLAG = "dbf:chunk-reload";

const MISSING_CHUNK =
  /ChunkLoadError|Loading chunk|Loading CSS chunk|dynamically imported module|module script failed/i;

function isMissingChunk(error) {
  return MISSING_CHUNK.test(`${error?.name || ""} ${error?.message || ""}`);
}

function readFlag() {
  try {
    return window.sessionStorage.getItem(RELOAD_FLAG) === "1";
  } catch (unavailable) {
    return true;
  }
}

// False when the flag did not stick, as in private browsing. A reload then would
// leave no trace and repeat without end.
function markReload() {
  try {
    window.sessionStorage.setItem(RELOAD_FLAG, "1");
    return window.sessionStorage.getItem(RELOAD_FLAG) === "1";
  } catch (unavailable) {
    return false;
  }
}

export function clearChunkReloadFlag() {
  try {
    window.sessionStorage.removeItem(RELOAD_FLAG);
  } catch (unavailable) {
    // Without storage no flag was ever set.
  }
}

class RouteBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (!isMissingChunk(error) || readFlag()) return;
    // A reload would throw away the only copy of an unsent note.
    if (this.props.holdsNote()) return;
    if (markReload()) window.location.reload();
  }

  componentDidUpdate(prevProps) {
    if (this.state.failed && prevProps.path !== this.props.path) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main
        id={MAIN_ID}
        tabIndex={-1}
        data-surface="light"
        className="relative isolate flex min-h-[60svh] flex-col justify-center overflow-hidden pb-10 pt-plate-top"
      >
        <ChartGround />
        <Container className="flex flex-col items-start gap-6">
          <div className="flex flex-col items-start gap-4">
            <h1 className="m-0 max-w-plate-title text-h1-mobile text-primary md:text-h1">
              Something went wrong here.
            </h1>
            <p className="m-0 max-w-plate-lede text-lead-mobile text-secondary md:text-lead">
              Reload the page to try again. If it still will not open, the yard
              can answer anything the site would have told you.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" onClick={() => window.location.reload()}>
              Reload the Page
            </Button>
            <Button href={telHref()}>
              <PhoneIcon className="flex-none" />
              Call {PHONE_NUMBER}
            </Button>
          </div>
        </Container>
      </main>
    );
  }
}

export default RouteBoundary;
