import React from "react";
import { getPendingCount, subscribe } from "./../googleApiFetch";

class ApiSpinner extends React.Component {
  state = { loading: getPendingCount() > 0 };

  componentDidMount() {
    this.unsubscribe = subscribe((count) =>
      this.setState({ loading: count > 0 }),
    );
  }

  componentWillUnmount() {
    this.unsubscribe();
  }

  render() {
    return (
      <span
        className={`apiSpinner${this.state.loading ? " isLoading" : ""}`}
        role="status"
        aria-live="polite"
        aria-label={this.state.loading ? "Loading" : undefined}
      />
    );
  }
}

export default ApiSpinner;
