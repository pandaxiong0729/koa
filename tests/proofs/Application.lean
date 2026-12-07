namespace Koa.Application

def headJson {α σ ε : Type}
    (headersSent : Bool) (suppliedLength : Option Nat)
    (body : α) (serialize : α → StateT σ (Except ε) (Option Nat)) :
    StateT σ (Except ε) (Option Nat) :=
  if headersSent || suppliedLength.isSome then
    pure suppliedLength
  else
    serialize body

theorem supplied_length_preserves_state {α σ ε : Type}
    (headersSent : Bool) (length : Nat) (body : α)
    (serialize : α → StateT σ (Except ε) (Option Nat)) (state : σ) :
    (headJson headersSent (some length) body serialize).run state =
      .ok (some length, state) := by
  cases headersSent <;> rfl

theorem sent_headers_preserve_state {α σ ε : Type}
    (length : Option Nat) (body : α)
    (serialize : α → StateT σ (Except ε) (Option Nat)) (state : σ) :
    (headJson true length body serialize).run state = .ok (length, state) := by
  rfl

theorem missing_length_runs_serializer {α σ ε : Type}
    (body : α) (serialize : α → StateT σ (Except ε) (Option Nat)) (state : σ) :
    (headJson false none body serialize).run state = (serialize body).run state := by
  rfl

def ObservedHeadMatches
    (headersSent : Bool) (suppliedLength : Option Nat) (throwOnSerialize : Bool)
    (bodyBytes calls status : Nat) (length : Option Nat) : Prop :=
  let serialize (bytes : Nat) : StateT Nat (Except Unit) (Option Nat) :=
    fun count => if throwOnSerialize then .error () else .ok (some bytes, count + 1)
  status = 200 ∧
    ((headJson headersSent suppliedLength bodyBytes serialize).run 0).toOption = some (length, calls)

end Koa.Application
