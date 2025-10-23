import React, { useState, useEffect } from "react";
import PButton from "../PButton";
import "./index.scss";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const [showMiddlePages, setShowMiddlePages] = useState(false);

  const CONST = {
    VISIBLE_PAGES: 5,
    MAX_DISPLAY_PAGES: 7,
    ELLIPSIS: "...",
  };

  useEffect(() => {
    if (showMiddlePages) {
      const handleClickOutside = () => {
        setShowMiddlePages(false);
      };

      document.addEventListener("click", handleClickOutside, { capture: true });
      return () => {
        document.removeEventListener("click", handleClickOutside, {
          capture: true,
        });
      };
    }
  }, [showMiddlePages]);

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);

      setShowMiddlePages(false);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);

      setShowMiddlePages(false);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];
    const firstPage = 1;
    const lastPage = totalPages;

    if (totalPages <= CONST.MAX_DISPLAY_PAGES) {
      for (let page = firstPage; page <= lastPage; page++) {
        pageNumbers.push(page);
      }
    } else {
      let leftSide: number;
      let rightSide: number;

      if (showMiddlePages) {
        leftSide = Math.max(firstPage, currentPage - 2);
        rightSide = Math.min(lastPage, currentPage + 2);

        pageNumbers.push(firstPage);
        if (leftSide > firstPage + 1) {
          pageNumbers.push(CONST.ELLIPSIS);
        }
      } else {
        leftSide = Math.max(
          firstPage,
          currentPage - Math.floor(CONST.VISIBLE_PAGES / 2)
        );
        rightSide = Math.min(
          lastPage,
          currentPage + Math.floor(CONST.VISIBLE_PAGES / 2)
        );

        if (leftSide > firstPage) {
          pageNumbers.push(firstPage);
          if (leftSide > firstPage + 1) {
            pageNumbers.push(CONST.ELLIPSIS);
          }
        }
      }

      for (let page = leftSide; page <= rightSide; page++) {
        if (!pageNumbers.includes(page)) {
          pageNumbers.push(page);
        }
      }

      if (rightSide < lastPage) {
        if (rightSide < lastPage - 1) {
          pageNumbers.push(CONST.ELLIPSIS);
        }

        if (!pageNumbers.includes(lastPage)) {
          pageNumbers.push(lastPage);
        }
      }
    }

    return pageNumbers.map((page, index) => {
      if (page === CONST.ELLIPSIS) {
        return (
          <span
            key={`ellipsis-${index}`}
            className="ellipsis"
            onClick={(e) => {
              e.stopPropagation();
              setShowMiddlePages(!showMiddlePages);
            }}
          >
            {CONST.ELLIPSIS}
          </span>
        );
      }
      return (
        <PButton
          key={`page-${page}`}
          text={page.toString()}
          onClick={() => {
            onPageChange(page as number);

            setShowMiddlePages(false);
          }}
          className={`pageItem ${currentPage === page ? "active" : ""}`}
          
        />
      );
    });
  };

  return (
    <div className="pPagination" onClick={(e) => e.stopPropagation()}>
      <PButton
        type="icon"
        icon={<i className="iconfont icon-arrow"></i>}
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className="prevBtn"
      />
      {renderPageNumbers()}
      <PButton
        type="icon"
        icon={<i className="iconfont icon-arrow"></i>}
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="nextBtn"
      />
    </div>
  );
};

export default Pagination;
