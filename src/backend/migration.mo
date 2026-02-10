module {
  type Actor = { var idCounter : Nat };

  public func run(state : Actor) : Actor {
    state;
  };
};
