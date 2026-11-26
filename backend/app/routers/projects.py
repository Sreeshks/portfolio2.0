from __future__ import annotations

from typing import List

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth import get_current_admin
from app.database import get_db
from app.models import AdminUser, Project
from app.schemas import ProjectCreate, ProjectOut, ProjectReorderItem, ProjectUpdate

router = APIRouter(prefix="/api/projects", tags=["Projects"])


@router.get("", response_model=List[ProjectOut])
def list_projects(
    include_hidden: bool = False,
    db: Session = Depends(get_db),
) -> List[Project]:
    stmt = select(Project)
    if not include_hidden:
        stmt = stmt.where(Project.is_hidden == False)  # noqa: E712
    stmt = stmt.order_by(Project.order.asc(), Project.id.asc())
    return list(db.scalars(stmt).all())


@router.post("", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> Project:
    project = Project(**payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.put("/reorder", response_model=List[ProjectOut])
def reorder_projects(
    items: List[ProjectReorderItem],
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> List[Project]:
    order_map = {item.id: item.order for item in items}
    projects = list(db.scalars(select(Project).where(Project.id.in_(order_map.keys()))).all())
    for proj in projects:
        proj.order = order_map[proj.id]
    db.commit()
    stmt = select(Project).order_by(Project.order.asc(), Project.id.asc())
    return list(db.scalars(stmt).all())


@router.get("/{project_id}", response_model=ProjectOut)
def get_project(project_id: int, db: Session = Depends(get_db)) -> Project:
    project = db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    return project


@router.put("/{project_id}", response_model=ProjectOut)
def update_project(
    project_id: int,
    payload: ProjectUpdate,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> Project:
    project = db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT, response_class=Response)
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    _: AdminUser = Depends(get_current_admin),
) -> Response:
    project = db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    db.delete(project)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
