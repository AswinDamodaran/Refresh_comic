from fastapi import APIRouter, HTTPException, Depends, status, Response
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.security import hash_psw, create_access_token, verify_psw
from app.deps import get_current_user, get_optional_current_user


router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/register", response_model=schemas.UserOut)
def register(payload: schemas.UserRegister, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.email == payload.email).first()

    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Email already exists"
        )

    new_user = models.User(
        email=payload.email, hashed_password=hash_psw(payload.password), is_admin=False
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@router.post("/login")
def login(
    payload: schemas.UserLogin, response: Response, db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(payload.email == models.User.email).first()
    if not user or not verify_psw(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect email or password",
        )
    token = create_access_token(data={"sub": str(user.id), "is_admin": user.is_admin})

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=60 * 60 * 24,
    )
    return {
        "message": "Login successful",
        "user": {"email": user.email, "is_admin": user.is_admin},
    }


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(key="access_token")
    return {"message": "Logged out successfully"}


@router.get("/me", response_model=schemas.UserOut)
def get_me(current_user: models.User = Depends(get_current_user)):
    return current_user


@router.get("/session", response_model=schemas.UserOut | None)
def get_session(current_user: models.User | None = Depends(get_optional_current_user)):
    return current_user
