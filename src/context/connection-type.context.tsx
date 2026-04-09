import { createContext, useContext, useReducer } from "react";

export const ConnectionTypeEnum = {
  BLUETOOTH: "bluetooth",
  USB: "usb",
} as const;

export type ConnectionType = (typeof ConnectionTypeEnum)[keyof typeof ConnectionTypeEnum];

export interface InitialState {
  connection_type: ConnectionType;
}

const initialState: InitialState = {
  connection_type: ConnectionTypeEnum.BLUETOOTH,
};

interface ConnectionTypeContextValue {
  state: InitialState;
  dispatch: React.Dispatch<ConnectionTypeAction>;
}

type ConnectionTypeAction = { type: "SET_CONNECTION_TYPE"; payload: ConnectionType };

function connectionTypeReducer(state: InitialState, action: ConnectionTypeAction): InitialState {
  switch (action.type) {
    case "SET_CONNECTION_TYPE":
      return { ...state, connection_type: action.payload };

    default:
      return state;
  }
}

const ConnectionTypeContext = createContext<ConnectionTypeContextValue | null>(null);

export function ConnectionTypeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(connectionTypeReducer, initialState);

  return <ConnectionTypeContext.Provider value={{ state, dispatch }}>{children}</ConnectionTypeContext.Provider>;
}

export function useConnectionType() {
  const context = useContext(ConnectionTypeContext);
  if (!context) {
    throw new Error("useConnectionType must be used within a ConnectionTypeProvider");
  }

  return context;
}
