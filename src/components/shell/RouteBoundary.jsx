import { Component } from "react";
import {
  PHONE_NUMBER,
  telHref,
} from "../../constants/contact/PhoneNumberConstants";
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

function writeFlag(value) {
  try {
    if (value) window.sessionStorage.setItem(RELOAD_FLAG, "1");
    else window.sessionStorage.removeItem(RELOAD_FLAG);
  } catch (unavailable) {
    // Private browsing refuses the write; readFlag then treats the reload as used.
  }
}

export function clearChunkReloadFlag() {
  writeFlag(false);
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
    if (isMissingChunk(error) && !readFlag()) {
      writeFlag(true);
      window.location.reload();
    }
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
